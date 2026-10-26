require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const {
  DynamoDBDocumentClient,
  QueryCommand,
  PutCommand,
} = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const ddbClient = new DynamoDBClient({
  region: process.env.AWS_REGION || 'ap-south-1',
  ...(process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
    ? {
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        },
      }
    : {}),
});

const docClient = DynamoDBDocumentClient.from(ddbClient);
const TABLE = process.env.DYNAMODB_TABLE || 'roadsense-events';

app.get('/api/events', async (_req, res) => {
  try {
    const cmd = new QueryCommand({
      TableName: TABLE,
      KeyConditionExpression: 'pk = :pk',
      ExpressionAttributeValues: { ':pk': 'EVENT' },
      ScanIndexForward: false,
    });
    const result = await docClient.send(cmd);
    const events = (result.Items || []).map((item) => ({
      eventId: item.eventId,
      timestamp: item.timestamp,
      severity: item.severity,
      object_class: item.object_class,
      distance_cm: item.distance_cm,
      jerk: item.jerk,
      location: item.location || null,
    }));
    res.json(events);
  } catch (err) {
    console.error('Query error:', err);
    res.status(500).json({ error: 'Failed to fetch events', details: err.message });
  }
});

app.post('/api/simulate', async (_req, res) => {
  try {
    const classes = ['pedestrian', 'two-wheeler', 'vehicle', 'none'];
    const event = {
      pk: 'EVENT',
      timestamp: Math.floor(Date.now() / 1000),
      eventId: uuidv4(),
      severity: Math.floor(Math.random() * 5) + 1,
      object_class: classes[Math.floor(Math.random() * classes.length)],
      distance_cm: parseFloat((Math.random() * 50 + 2).toFixed(1)),
      jerk: parseFloat((Math.random() * 30 + 5).toFixed(1)),
      location:
        Math.random() > 0.2
          ? {
              lat: parseFloat((12.9716 + (Math.random() - 0.5) * 0.02).toFixed(4)),
              lon: parseFloat((77.5946 + (Math.random() - 0.5) * 0.02).toFixed(4)),
              speed_kmph: parseFloat((Math.random() * 40 + 5).toFixed(1)),
            }
          : null,
    };
    await docClient.send(new PutCommand({ TableName: TABLE, Item: event }));
    const { pk: _, ...response } = event;
    res.status(201).json(response);
  } catch (err) {
    console.error('Put error:', err);
    res.status(500).json({ error: 'Failed to simulate event', details: err.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`RoadSense AI backend on port ${PORT}`);
});

app.post('/api/events', async (req, res) => {
  try {
    const body = req.body || {};
    const event = {
      pk: 'EVENT',
      timestamp: Math.floor(body.timestamp || Date.now() / 1000),
      eventId: body.eventId || uuidv4(),
      severity: body.severity,
      object_class: body.object_class,
      distance_cm: body.distance_cm,
      jerk: body.jerk,
      location: body.location || null,
    };
    await docClient.send(new PutCommand({ TableName: TABLE, Item: event }));
    const { pk: _, ...response } = event;
    res.status(201).json(response);
  } catch (err) {
    console.error('Ingest error:', err);
    res.status(500).json({ error: 'Failed to store event', details: err.message });
  }
});
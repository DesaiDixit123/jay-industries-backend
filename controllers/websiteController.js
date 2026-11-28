import mongoose from 'mongoose';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { getAggregatedWebsiteData } from '../services/websiteService.js';

export const getHealth = asyncHandler(async (_req, res) => {
  const dbStateMap = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };

  const dbStatus = dbStateMap[mongoose.connection.readyState] || 'unknown';

  return sendSuccess(
    res,
    {
      status: dbStatus === 'connected' ? 'ok' : 'degraded',
      database: dbStatus,
      uptime: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
    'API health status retrieved'
  );
});

export const getWebsiteData = asyncHandler(async (_req, res) => {
  const data = await getAggregatedWebsiteData();
  return sendSuccess(res, data, 'Website content fetched successfully');
});

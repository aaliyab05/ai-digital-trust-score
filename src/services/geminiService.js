import { runPythonAnalysis } from './apiService.js';

export const analyzeText = async (text, uid) => {
  return runPythonAnalysis('text', text, uid);
};

export const analyzeImage = async (base64Data, mimeType, uid) => {
  return runPythonAnalysis('image', base64Data, uid);
};

export const analyzeVideo = async (base64Data, mimeType, uid) => {
  return runPythonAnalysis('video', base64Data, uid);
};

export const analyzeFace = async (base64Data, mimeType, uid) => {
  return runPythonAnalysis('face', base64Data, uid);
};
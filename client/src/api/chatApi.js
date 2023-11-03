import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4001/api';

export async function sendMessage(messages, text, imageDataUrl) {
  const response = await axios.post(`${API_BASE_URL}/chat`, {
    messages,
    text,
    imageDataUrl
  });

  return response.data.reply;
}

// TODO: revisit

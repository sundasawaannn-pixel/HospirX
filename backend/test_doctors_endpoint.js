
import axios from "axios";

const API_PARAMS = "693b3137dec280ad268a885e"; // Ali sher hospital ID from debug output
const API_URL = `http://localhost:5000/api/users/doctors/${API_PARAMS}`;

import fs from "fs";

const logStream = fs.createWriteStream("test_endpoint_output.txt", { flags: 'a' });
const log = (msg) => {
  console.log(msg);
  logStream.write(msg + "\n");
};

const testEndpoint = async () => {
  try {
    log(`Fetching from: ${API_URL}`);
    const response = await axios.get(API_URL);
    log("Response Data: " + JSON.stringify(response.data, null, 2));
  } catch (error) {
    log("Error: " + error.message);
    if (error.response) {
      log("Response Status: " + error.response.status);
      log("Response Data: " + JSON.stringify(error.response.data));
    }
  }
};

testEndpoint();

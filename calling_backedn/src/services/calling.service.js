import logger from "../utils/logger.js";
import sendRequest from "../utils/send-req.js";

export const initiateCall = async (to, from, by) => {
  try {
    const res = await sendRequest.post(
      "https://api-smartflo.tatateleservices.com/v1/click_to_call",
      {
        agent_number: by,
        destination_number: to,
        caller_id: from,
        async: 1,
        get_call_id: 1,
      },
    );

    return res.data;
  } catch (error) {
    logger.error("Error initiating call:", {
      status: error.response.status,
      statusText: error.response.statusText,
      data: error.response.data,
    });
    return Promise.reject(error);
  }
};
export const initiateCallDialShree = async (to, by, vendorId) => {
  try {
    const res = await sendRequest.post(
      `https://${process.env.DIALSHREE_SERVER_PREFIX}.elisiontec.com/api/manual-dial`,
      {
        value: to,
        search: "NO",
        preview: "NO",
        focus: "NO",
        agent_user: by,
        vendor_id: vendorId,
      },
    );
    logger.info("DialShree Call Payload:", {
      value: to,
      search: "NO",
      preview: "NO",
      focus: "NO",
      agent_user: by,
      vendor_id: vendorId,
    });
    console.log("DialShree Call Response:", res.data);
    const reply = res.data;
    // console.log("DialShree Call Response:", reply);
    if (!reply.status || reply.error)
      throw new Error(reply || "Error initiating call");

    return reply;
  } catch (error) {
    logger.error("Error initiating call:", {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
    });
    return Promise.reject(error);
  }
};

export const getCallData = async (callId) => {
  try {
    const res = await sendRequest.get(
      "https://api-smartflo.tatateleservices.com/v1/call/records?call_id=" +
        callId,
    );
    // console.log(res.data.results[0]);
    return res.data.results[0];
  } catch (error) {
    logger.error("Error initiating call:", {
      status: error.response.status,
      statusText: error.response.statusText,
      data: error.response.data,
    });
    return Promise.reject(error);
  }
};

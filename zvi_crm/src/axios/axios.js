import LocalStorageService from "@/utils/localStorage";
import axios from "axios";
import toast from "react-hot-toast";

export const api = axios.create({
  baseURL: `${import.meta.env.VITE_BASE_URL}/`,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor to add token to every request
api.interceptors.request.use(
  (config) => {
    const token = LocalStorageService.getToken();
    if (token && token !== "undefined") {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Authentication services
export const authService = {
  login: async (credentials) => {
    try {
      const response = await api.post("/auth/login", credentials);

      console.log(response);

      if (response?.status === 200) {
        LocalStorageService.setToken(response.data.data.token);
        LocalStorageService.setUser(response.data.data.user);

        // LOCATION TRACKING FLAG
        LocalStorageService.setItem("1");
      }

      return response.data;
    } catch (error) {
      throw error.response ? error.response.data : new Error("Login failed");
    }
  },

  logout: async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      LocalStorageService.removeToken();
      LocalStorageService.removeUser();
      LocalStorageService.removeItem("TRACKING_ENABLED");
    }
  },
};

// User management services
export const userService = {
  getUserProfile: async (userData) => {
    try {
      const response = await api.get("/users/profile", userData);
      if (response?.data?.success) {
        LocalStorageService.setUser(response.data.data);
      }
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("User creation failed");
    }
  },

  createUser: async (userData) => {
    try {
      const response = await api.post("/users", userData);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("User creation failed");
    }
  },
  // break controller
  startBreak: async (breakData) => {
    try {
      const response = await api.post("/sessions/break", breakData);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Failed to start break");
    }
  },
  endBreak: async (updateBreak) => {
    try {
      const response = await api.patch("/sessions/break", updateBreak);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Failed to end break");
    }
  },

  updateProfile: async ({ _id, ...profileData }) => {
    console.log("this is id", _id);
    try {
      const response = await api.patch(`/users/${_id}`, profileData);

      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Profile update failed");
    }
  },

  getUserList: async (queryParams = {}) => {
    try {
      const response = await api.get("/users", { params: queryParams });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching user list failed");
    }
  },
  getUserActivityReport: async (queryParams = {}) => {
    try {
      const response = await api.get("/reports/user-activity", {
        params: queryParams,
      });

      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching user activity report failed");
    }
  },

  getSingleUser: async (_id) => {
    console.log("this is usersingle id", _id);
    try {
      const response = await api.get(`/users/${_id}`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching user list failed");
    }
  },
  deleteUser: async (_id) => {
    try {
      const response = await api.delete(`/users/${_id}`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Deleting user failed");
    }
  },
};

export const dashboardService = {
  getStatsData: async () => {
    try {
      const response = await api.get("/dashboard/stats-data");
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching statistics failed");
    }
  },
};

// Survey management services
export const surveyService = {
  createSurvey: async (surveyData) => {
    try {
      const response = await api.post("/surveys", surveyData);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Survey creation failed");
    }
  },
  createSurvey2: async (surveyData) => {
    try {
      const response = await api.post("/surveys/response2", surveyData);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Survey creation failed");
    }
  },

  getSurveySummaryData: async (surveyBatchSlotReportDates = {}) => {
    try {
      const response = await api.get("/surveys/survey-summary-data", {
        params: surveyBatchSlotReportDates,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching survey statistics failed");
    }
  },

  getSurveys: async (state) => {
    try {
      const response = await api.get("/surveys", {
        params: { state },
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys failed");
    }
  },

  getSingleSurvey: async ({ state, id }) => {
    try {
      const response = await api.get(`/surveys/${id}`, {
        params: { state },
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys failed");
    }
  },

  submitResponse: async (responseData) => {
    try {
      const response = await api.post("/surveys/response", responseData);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Survey response submission failed");
    }
  },

  // inputs
  getInputsData: async () => {
    try {
      const response = await api.get(`/surveys/input2`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  // inputs
  getInputsData: async (id) => {
    try {
      const response = await api.get(`/surveys/start-process/${id}`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  getResponseOutputsData: async () => {
    try {
      const response = await api.get(`/surveys/response-outputs`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  getAllOutputs: async (reportDates = {}) => {
    try {
      const response = await api.get(`/surveys/get-all-outputs`, {
        params: reportDates,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  downloadResponseOutputs: async (reportDates = {}) => {
    try {
      const response = await api.get(`/surveys/download-response-outputs`, {
        params: reportDates,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  createInputsData: async () => {
    try {
      const response = await api.post(`/surveys/input2create`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  pullData: async () => {
    try {
      const response = await api.get(`/surveys/pull-data`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Survey data pull failed");
    }
  },

  pushData: async () => {
    try {
      const response = await api.get(`/surveys/push-data`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Survey data push failed");
    }
  },
};

// Super Audit management services
export const superAuditService = {
  createSurvey: async (surveyData) => {
    try {
      const response = await api.post("/super-audit", surveyData);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Survey creation failed");
    }
  },
  createSurvey2: async (surveyData) => {
    try {
      const response = await api.post("/super-audit/response2", surveyData);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Survey creation failed");
    }
  },

  getSuperAuditSummaryData: async (surveyBatchSlotReportDates = {}) => {
    try {
      const response = await api.get("/super-audit/super-audit-summary-data", {
        params: surveyBatchSlotReportDates,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching survey statistics failed");
    }
  },

  getSurveys: async (state) => {
    try {
      const response = await api.get("/super-audit", {
        params: { state },
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys failed");
    }
  },

  getSingleSurvey: async ({ state, id }) => {
    try {
      const response = await api.get(`/super-audit/${id}`, {
        params: { state },
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys failed");
    }
  },

  submitResponse: async (responseData) => {
    try {
      const response = await api.post("/super-audit/response", responseData);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Survey response submission failed");
    }
  },

  // inputs
  getInputsData: async () => {
    try {
      const response = await api.get(`/super-audit/input2`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  // inputs
  getInputsData: async (id) => {
    try {
      const response = await api.get(`/super-audit/start-process/${id}`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  getResponseOutputsData: async () => {
    try {
      const response = await api.get(`/super-audit/response-outputs`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  getAllOutputs: async (reportDates = {}) => {
    try {
      const response = await api.get(`/super-audit/get-all-outputs`, {
        params: reportDates,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  downloadResponseOutputs: async (reportDates = {}) => {
    try {
      const response = await api.get(`/super-audit/download-response-outputs`, {
        params: reportDates,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  createInputsData: async () => {
    try {
      const response = await api.post(`/super-audit/input2create`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching surveys input failed");
    }
  },

  pullData: async () => {
    try {
      const response = await api.get(`/super-audit/pull-data`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Survey data pull failed");
    }
  },

  pushData: async () => {
    try {
      const response = await api.get(`/super-audit/push-data`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Survey data push failed");
    }
  },
};

// TVC management services
export const tvcService = {
  getTvcSummaryData: async (tvcBatchSlotReportDates = {}) => {
    try {
      const response = await api.get("/tvc/tvc-summary-data", {
        params: tvcBatchSlotReportDates,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching survey statistics failed");
    }
  },

  getTvc: async () => {
    try {
      const response = await api.get(`/tvc`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching tvc List failed");
    }
  },

  startTvcProcess: async (id) => {
    try {
      const response = await api.get(`/tvc/start-process/${id}`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching tvc List failed");
    }
  },
  uploadTvcCsv: async (csvData) => {
    try {
      const response = await api.post("/tvc/uploadCsv", csvData);
      console.log("this is response" + response);

      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("CSV upload failed");
    }
  },

  submitResponse: async (id, responses) => {
    try {
      const res = await api.post(`/tvc/${id}`, responses);
      return res.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Submission fail due to some api error");
    }
  },

  getAllOutputs: async (reportDates = {}) => {
    try {
      const response = await api.get("/tvc/get-all-outputs", {
        params: reportDates,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching tvc List failed");
    }
  },

  downloadResponseOutputs: async (reportDates = {}) => {
    try {
      const response = await api.get("/tvc/download-response-outputs", {
        params: reportDates,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("TVC report download failed");
    }
  },

  initiateCall: async (destNo, submissionId) => {
    try {
      const response = await api.post("/tvc/init-call", {
        destNo,
        submissionId,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("TVC call init failed");
    }
  },

  pullData: async () => {
    try {
      const response = await api.get(`/tvc/pull-data`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("TVC data pull failed");
    }
  },

  pushData: async () => {
    try {
      const response = await api.get(`/tvc/push-data`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("TVC data push failed");
    }
  },
};

// Feedback Call management services
export const feedbackCallService = {
  getFeedbackCallSummaryData: async (feedbackCallBatchSlotReportDates = {}) => {
    try {
      const response = await api.get(
        "/feedback-call/feedback-call-summary-data",
        {
          params: feedbackCallBatchSlotReportDates,
        },
      );
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching feedback call statistics failed");
    }
  },

  getFeedbackCall: async () => {
    try {
      const response = await api.get(`/feedback-call`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching feedback call List failed");
    }
  },

  startFeedbackCallProcess: async (id) => {
    try {
      const response = await api.get(`/feedback-call/start-process/${id}`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching feedback call List failed");
    }
  },

  submitResponse: async (id, responses) => {
    try {
      const res = await api.post(`/feedback-call/${id}`, responses);
      return res.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Submission fail due to some api error");
    }
  },

  getAllOutputs: async (reportDates = {}) => {
    try {
      const response = await api.get("/feedback-call/get-all-outputs", {
        params: reportDates,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching feedback call List failed");
    }
  },

  downloadResponseOutputs: async (reportDates = {}) => {
    try {
      const response = await api.get(
        "/feedback-call/download-response-outputs",
        {
          params: reportDates,
        },
      );
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Feedback call report download failed");
    }
  },

  initiateCall: async (destNo, submissionId) => {
    try {
      const response = await api.post("/feedback-call/init-call", {
        destNo,
        submissionId,
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Feedback call call init failed");
    }
  },

  pullData: async () => {
    try {
      const response = await api.get(`/feedback-call/pull-data`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Feedback call data pull failed");
    }
  },

  pushData: async () => {
    try {
      const response = await api.get(`/feedback-call/push-data`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Feedback call data push failed");
    }
  },
};

// Analytics services
export const analyticsService = {
  getSurveyStatistics: async (surveyId) => {
    try {
      const response = await api.get(`/analytics/survey/${surveyId}`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching survey statistics failed");
    }
  },

  getProductivityStats: async (startDate, endDate) => {
    try {
      const response = await api.get("/analytics/productivity", {
        params: { startDate, endDate },
      });
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching productivity stats failed");
    }
  },
};

// Sessions services
export const sessionsService = {
  todaysSessions: async () => {
    try {
      const response = await api.get(`/sessions`);
      return response.data;
    } catch (error) {
      throw error.response
        ? error.response.data
        : new Error("Fetching survey statistics failed");
    }
  },
};

// Export services for use in components
export default {
  authService,
  userService,
  dashboardService,
  surveyService,
  superAuditService,
  tvcService,
  feedbackCallService,
  analyticsService,
  sessionsService,
};

// Error handling utility
export const handleApiError = (error) => {
  // console.log({error});
  if (error?.response) {
    // Handle specific error scenarios
    switch (error.response.status) {
      case 401:
        localStorage.removeItem("token");
        window.location.href = "/signin";
        break;
      case 403:
        // Forbidden - insufficient permissions
        console.log("You do not have permission to perform this action");
        break;
      case 500:
        // Server error
        console.log("An internal server error occurred");
        break;
      default:
        console.log(error.response.data.message || "An error occurred");
    }
  } else if (error?.request) {
    // The request was made but no response was received
    console.error("No response received:", error.request);
    console.log(
      "No response from server. Please check your network connection.",
    );
  } else {
    // Something happened in setting up the request
    console.error("Error:", error);
    toast.error(error.message || "An unexpected error occurred");
  }
};

export const locationApi = {
  ping: (payload) => {
    return api.post("/location/ping", payload);
  },
};
export const adminLocationApi = {
  getLiveAgents: () => api.get("/admin/location/live"),
  getAgentHistory: (agentId, from, to) =>
    api.get(`/admin/location/history/${agentId}`, {
      params: { from, to },
    }),
};

export const callService = {
  /* ===============================
     ADMIN
  ================================ */
  uploadCsv: (payload) => api.post("/calling/upload", payload),

  //  get next auto-assigned call
  getNextCall: async () => {
    try {
      const res = await api.get("/calling/agent/next");
      return res.data;
    } catch (err) {
      throw err.response ? err.response.data : err;
    }
  },
  startCallingProcess: async (callDataId) => {
    try {
      const res = await api.post(`/calling/agent/${callDataId}/start`);
      return res.data;
    } catch (err) {
      throw err.response ? err.response.data : err;
    }
  },

  initiateCall: async (callDataId) => {
    try {
      const res = await api.post(`/calling/agent/${callDataId}/initiate`);
      return res.data;
    } catch (err) {
      throw err.response ? err.response.data : err;
    }
  },

  submitResponse: async (callDataId, payload) => {
    try {
      const res = await api.post(
        `/calling/agent/${callDataId}/submit`,
        payload,
      );
      return res.data;
    } catch (err) {
      throw err.response ? err.response.data : err;
    }
  },
  getCompletedReport: () => api.get("/calling/admin/completed-report"),
};

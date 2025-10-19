import axios from "axios";

const githubApi = async (username: string): Promise<any> => {
  try {
    const response = await axios.get(`https://api.github.com/users/${username}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching GitHub user data:", error);
    throw error;
  }
};

export default githubApi;

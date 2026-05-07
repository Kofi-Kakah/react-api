const API_KEY = "31c853052162f9ca7d559b6122fcc837";
const BASE_URL = "https://v3.football.api-sports.io";

// Shared headers — uses the correct header name required by api-sports.io
const getHeaders = () => ({
  "Content-Type": "application/json",
  "x-apisports-key": API_KEY, // FIX: was "X-Api-Key", correct header is "x-apisports-key"
});

export const fetchLeagues = async () => {
  try {
    const response = await fetch(`${BASE_URL}/leagues?season=2023`, {
      method: "GET",
      mode: "cors", // FIX: explicitly declare CORS mode
      headers: getHeaders(),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching leagues:", error);
    throw error;
  }
};

export const fetchTeams = async (leagueId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/teams?league=${leagueId}&season=2023`,
      {
        method: "GET",
        mode: "cors",
        headers: getHeaders(),
      }
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching teams:", error);
    throw error;
  }
};

export const fetchFixtures = async (leagueId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/fixtures?league=${leagueId}&season=2023`,
      {
        method: "GET",
        mode: "cors",
        headers: getHeaders(),
      }
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching fixtures:", error);
    throw error;
  }
};

export const fetchStandings = async (leagueId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/standings?league=${leagueId}&season=2023`,
      {
        method: "GET",
        mode: "cors",
        headers: getHeaders(),
      }
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching standings:", error);
    throw error;
  }
};

export const fetchTopScorers = async (leagueId) => {
  try {
    const response = await fetch(
      `${BASE_URL}/players/topscorers?league=${leagueId}&season=2023`,
      {
        method: "GET",
        mode: "cors",
        headers: getHeaders(),
      }
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching top scorers:", error);
    throw error;
  }
};

export const fetchTeamDetails = async (teamId) => {
  try {
    const response = await fetch(`${BASE_URL}/teams?id=${teamId}`, {
      method: "GET",
      mode: "cors",
      headers: getHeaders(),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching team details:", error);
    throw error;
  }
};

export const fetchPlayerDetails = async (playerId) => {
  try {
    // FIX: added &season=2023 — without a season param the API returns empty results
    const response = await fetch(
      `${BASE_URL}/players?id=${playerId}&season=2023`,
      {
        method: "GET",
        mode: "cors",
        headers: getHeaders(),
      }
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching player details:", error);
    throw error;
  }
};

export const fetchFixtureDetails = async (fixtureId) => {
  try {
    const response = await fetch(`${BASE_URL}/fixtures?id=${fixtureId}`, {
      method: "GET",
      mode: "cors",
      headers: getHeaders(),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching fixture details:", error);
    throw error;
  }
};

export const fetchLeagueDetails = async (leagueId) => {
  try {
    const response = await fetch(`${BASE_URL}/leagues?id=${leagueId}`, {
      method: "GET",
      mode: "cors",
      headers: getHeaders(),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching league details:", error);
    throw error;
  }
};

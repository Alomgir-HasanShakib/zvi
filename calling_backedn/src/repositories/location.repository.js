export async function getAllLastLocations() {
  const [rows] = await global.mysqlDB.query(`
    SELECT agent_id, latitude, longitude, accuracy, updated_at
    FROM agent_last_location
    ORDER BY updated_at DESC
  `);
  return rows;
}

export async function getLastLocation(agentId) {
  const [rows] = await global.mysqlDB.query(
    `
    SELECT agent_id, latitude, longitude, accuracy, updated_at
    FROM agent_last_location
    WHERE agent_id = ?
    LIMIT 1
    `,
    [agentId]
  );
  return rows[0] || null;
}

export async function upsertLastLocation({
  agentId,
  latitude,
  longitude,
  accuracy,
}) {
  await global.mysqlDB.query(
    `
    INSERT INTO agent_last_location
      (agent_id, latitude, longitude, accuracy, updated_at)
    VALUES (?, ?, ?, ?, NOW())
    ON DUPLICATE KEY UPDATE
      latitude = VALUES(latitude),
      longitude = VALUES(longitude),
      accuracy = VALUES(accuracy),
      updated_at = NOW()
    `,
    [agentId, latitude, longitude, accuracy]
  );
}

export async function insertLocationHistory({
  agentId,
  latitude,
  longitude,
  accuracy,
}) {
  await global.mysqlDB.query(
    `
    INSERT INTO agent_location_history
      (agent_id, latitude, longitude, accuracy, created_at)
    VALUES (?, ?, ?, ?, NOW())
    `,
    [agentId, latitude, longitude, accuracy]
  );
}

export async function getAgentHistory(agentId, from, to) {
  const [rows] = await global.mysqlDB.query(
    `
    SELECT latitude, longitude, accuracy, created_at
    FROM agent_location_history
    WHERE agent_id = ?
      AND created_at BETWEEN ? AND ?
    ORDER BY created_at ASC
    `,
    [agentId, from, to]
  );
  return rows;
}

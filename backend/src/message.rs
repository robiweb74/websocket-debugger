use serde::Serialize;
use uuid::Uuid;

#[derive(Serialize, Clone, Debug)]
pub struct SystemMetricsMessage {
    #[serde(rename = "type")]
    pub message_type: String,
    pub timestamp: u64,
    pub data: MetricsData,
    pub message_id: String,
}

#[derive(Serialize, Clone, Debug)]
pub struct MetricsData {
    pub cpu_usage: f32,
    pub memory_used: f32,
    pub memory_total: f32,
    pub memory_percent: f32,
    pub uptime: u64,
}

impl SystemMetricsMessage {
    pub fn new(data: MetricsData) -> Self {
        use std::time::{SystemTime, UNIX_EPOCH};

        let timestamp = SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .unwrap()
            .as_millis() as u64;

        Self {
            message_type: "metrics".to_string(),
            timestamp,
            data,
            message_id: Uuid::new_v4().to_string(),
        }
    }
}

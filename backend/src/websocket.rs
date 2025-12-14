use axum::{
    extract::ws::{Message, WebSocket, WebSocketUpgrade},
    response::Response,
};
use std::time::Duration;
use tokio::time;

use crate::message::SystemMetricsMessage;
use crate::metrics::generate_metrics;

pub async fn websocket_handler(ws: WebSocketUpgrade) -> Response {
    ws.on_upgrade(handle_socket)
}

async fn handle_socket(mut socket: WebSocket) {
    println!("New WebSocket client connected");

    let start_time = std::time::Instant::now();

    // Send metrics every 1.5 seconds
    let mut interval = time::interval(Duration::from_millis(1500));

    loop {
        interval.tick().await;

        let mut metrics_data = generate_metrics();
        metrics_data.uptime = start_time.elapsed().as_secs();

        let message = SystemMetricsMessage::new(metrics_data);

        match serde_json::to_string(&message) {
            Ok(json) => {
                if socket.send(Message::Text(json)).await.is_err() {
                    println!("Client disconnected");
                    break;
                }
            }
            Err(e) => {
                eprintln!("Failed to serialize message: {}", e);
            }
        }
    }
}

mod message;
mod metrics;
mod websocket;

use axum::{routing::get, Router};
use tower_http::cors::CorsLayer;

#[tokio::main]
async fn main() {
    // Configure CORS to allow frontend origin
    let cors = CorsLayer::very_permissive();

    // Build router
    let app = Router::new()
        .route("/ws", get(websocket::websocket_handler))
        .layer(cors);

    // Bind to localhost:8080
    let listener = tokio::net::TcpListener::bind("0.0.0.0:8080")
        .await
        .unwrap();

    println!("🚀 WebSocket server running on ws://localhost:8080/ws");

    // Start server
    axum::serve(listener, app).await.unwrap();
}

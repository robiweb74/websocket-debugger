use crate::message::MetricsData;
use rand::Rng;

pub fn generate_metrics() -> MetricsData {
    let mut rng = rand::thread_rng();

    // Generate random but realistic-looking metrics
    let cpu_usage = rng.gen_range(10.0..95.0);
    let memory_total = 8192.0; // 8GB
    let memory_percent = rng.gen_range(20.0..75.0);
    let memory_used = (memory_total * memory_percent) / 100.0;

    MetricsData {
        cpu_usage: ((cpu_usage * 100.0) as f32).round() / 100.0, // Round to 2 decimal places
        memory_used: ((memory_used * 10.0) as f32).round() / 10.0, // Round to 1 decimal place
        memory_total: memory_total as f32,
        memory_percent: ((memory_percent * 100.0) as f32).round() / 100.0,
        uptime: 0, // Will be set by the caller
    }
}

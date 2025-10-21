// server.js
const { exercise1, exercise2, exercise3, exercise4, exercise5, exercise6, exercise7, exercise8, exercise9, exercise10, bonusExercise, runExercise, runAllExercises } = require('./axios-exercises');

// Connect to Redis and start the server
async function startServer() {
    try {
        console.log('Starting server with Redis caching...');
        
        // Wait a moment for Redis to be ready
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Run all exercises
        await runAllExercises();
        
    } catch (error) {
        console.error('Server error:', error);
    }
}

// Start the server
startServer();
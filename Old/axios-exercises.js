/**
 * Axios Exercises - Student Version
 * 
 * Complete these 10 challenging exercises using Axios to interact with
 * the JSONPlaceholder API (https://jsonplaceholder.typicode.com/)
 * 
 * Prerequisites:
 * - Install axios: npm install axios
 * - Install redis: npm install redis
 * - Import axios: const axios = require('axios');
 * - Import redis: const redis = require('redis');
 */

const axios = require('axios');
const redis = require('redis');

// Base URL for JSONPlaceholder API
const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Redis client setup
const redisClient = redis.createClient({
    host: 'localhost',
    port: 6379
});

redisClient.on('error', (err) => {
    console.log('Redis Client Error', err);
});

/**
 * EXERCISE 1: Basic GET Request
 * 
 * Instructions:
 * - Fetch all posts from the API
 * - Display only the first 5 posts
 * - Show each post's ID and title
 * - Handle errors appropriately with try-catch
 * 
 * Expected Output:
 * First 5 posts:
 * ID: 1, Title: sunt aut facere repellat provident occaecati excepturi optio reprehenderit
 * ID: 2, Title: qui est esse
 * ID: 3, Title: ea molestias quasi exercitationem repellat qui ipsa sit aut
 * ID: 4, Title: eum et est occaecati
 * ID: 5, Title: nesciunt quas odio
 */
async function exercise1() {
    // Your implementation here
    console.log("Logged");
}

/**
 * EXERCISE 2: GET with Query Parameters
 * 
 * Instructions:
 * - Fetch posts from user with ID 1 using query parameters
 * - Display the count of posts for this user
 * - List all post titles for this user
 * - Use the params option in axios config
 * 
 * Expected Output:
 * User 1 has 10 posts:
 * - sunt aut facere repellat provident occaecati excepturi optio reprehenderit
 * - qui est esse
 * - ea molestias quasi exercitationem repellat qui ipsa sit aut
 * - eum et est occaecati
 * - nesciunt quas odio
 * - dolorem eum magni eos aperiam quia
 * - magnam facilis autem
 * - dolorem dolore est ipsam
 * - nesciunt iure omnis dolorem tempora et accusantium
 * - optio molestias id quia eum
 */
async function exercise2() {
    // Your implementation here
}

/**
 * EXERCISE 3: POST Request
 * 
 * Instructions:
 * - Create a new post with the following data:
 *   - title: "My New Post"
 *   - body: "This is the content of my new post"
 *   - userId: 1
 * - Display the created post's ID and title
 * - The API will return the post with a generated ID
 * 
 * Expected Output:
 * Post created successfully:
 * ID: 101
 * Title: My New Post
 */
async function exercise3() {
    // Your implementation here
}

/**
 * EXERCISE 4: PUT Request
 * 
 * Instructions:
 * - Update post with ID 1 completely with new data:
 *   - title: "Updated Post Title"
 *   - body: "This post has been completely updated"
 *   - userId: 2
 * - Display the updated post data in JSON format
 * - PUT replaces the entire resource
 * 
 * Expected Output:
 * Post updated successfully:
 * {
 *   "id": 1,
 *   "title": "Updated Post Title",
 *   "body": "This post has been completely updated",
 *   "userId": 2
 * }
 */
async function exercise4() {
    // Your implementation here
}

/**
 * EXERCISE 5: PATCH Request
 * 
 * Instructions:
 * - Partially update post with ID 2
 * - Change only the title to: "Partially Updated Title"
 * - Display the updated post data in JSON format
 * - PATCH only updates specified fields
 * 
 * Expected Output:
 * Post partially updated:
 * {
 *   "id": 2,
 *   "title": "Partially Updated Title",
 *   "body": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla",
 *   "userId": 1
 * }
 */
async function exercise5() {
    // Your implementation here
}

/**
 * EXERCISE 6: DELETE Request
 * 
 * Instructions:
 * - Delete post with ID 1
 * - Display a success message if deletion is successful
 * - Handle the case where the post might not exist (404 error)
 * - Check response status code
 * 
 * Expected Output:
 * Post with ID 1 deleted successfully
 * 
 * OR if post doesn't exist:
 * Post with ID 1 not found
 */
async function exercise6() {
    // Your implementation here
}

/**
 * EXERCISE 7: Concurrent Requests
 * 
 * Instructions:
 * - Make 3 concurrent requests using Promise.all:
 *   1. Fetch user with ID 1
 *   2. Fetch posts from user 1
 *   3. Fetch comments on post 1
 * - Display the user data, post count, and comment count
 * - All requests should run simultaneously
 * 
 * Expected Output:
 * User data: { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz", ... }
 * User has 10 posts
 * Post 1 has 5 comments
 */
async function exercise7() {
    // Your implementation here
}

/**
 * EXERCISE 8: Error Handling with Retry Logic
 * 
 * Instructions:
 * - Create a function called fetchWithRetry that retries requests up to 3 times
 * - If a request fails, wait 1 second before retrying
 * - Log each attempt (successful or failed)
 * - Use this function to fetch user data with ID 1
 * - Throw an error if all retries fail
 * 
 * Expected Output:
 * Attempt 1 to fetch https://jsonplaceholder.typicode.com/users/1
 * User data retrieved: { id: 1, name: "Leanne Graham", ... }
 * 
 * OR if retries are needed:
 * Attempt 1 to fetch https://jsonplaceholder.typicode.com/users/1
 * Attempt 1 failed: Network Error
 * Attempt 2 to fetch https://jsonplaceholder.typicode.com/users/1
 * User data retrieved: { id: 1, name: "Leanne Graham", ... }
 */
async function exercise8() {
    // Your implementation here
}

/**
 * EXERCISE 9: Request Interceptors
 * 
 * Instructions:
 * - Set up a request interceptor that:
 *   - Adds a custom header 'X-Custom-Header' with value 'MyCustomValue'
 *   - Logs all outgoing requests
 * - Set up a response interceptor that:
 *   - Logs all incoming responses with status code
 *   - Handles response errors
 * - Make a request to fetch all albums
 * - Display the count of albums fetched
 * 
 * Expected Output:
 * Making request to: https://jsonplaceholder.typicode.com/albums
 * Response received: 200 OK
 * Fetched 100 albums
 */
async function exercise9() {
    // Your implementation here
}

/**
 * EXERCISE 10: Complex Data Manipulation
 * 
 * Instructions:
 * - Fetch all users and all posts concurrently
 * - Create a summary object for each user showing:
 *   - User's name and email
 *   - Count of posts by that user
 *   - The most recent post title (highest ID) by that user
 * - Display the summary in a formatted way
 * - Handle users with no posts gracefully
 * 
 * Expected Output:
 * User Summary:
 * 
 * Leanne Graham (Sincere@april.biz)
 *   Posts: 10
 *   Most Recent: nesciunt iure omnis dolorem tempora et accusantium
 * 
 * Ervin Howell (Shanna@melissa.tv)
 *   Posts: 10
 *   Most Recent: voluptatem eligendi optio
 * 
 * ... (and so on for all 10 users)
 */
async function exercise10() {
    // Your implementation here
}

/**
 * BONUS EXERCISE: Redis Caching with Custom Axios Instance
 * 
 * Instructions:
 * - Create a custom Axios instance with:
 *   - Base URL set to JSONPlaceholder
 *   - Default timeout of 5 seconds
 *   - Custom headers (Content-Type and User-Agent)
 * - Implement caching logic:
 *   - Before making a request, check if data exists in Redis cache
 *   - If cached data exists, return it instead of making HTTP request
 *   - If not cached, make the HTTP request and store result in Redis
 *   - Set cache expiration to 60 seconds
 * - Use this cached instance to fetch todos
 * - Filter and display only completed todos
 * - Test the caching by making the same request twice (second should be faster)
 * 
 * Expected Output:
 * Cache miss - fetching from API
 * Total todos: 200
 * Completed todos: 90
 * Completed todos:
 * - delectus aut autem
 * - quis ut nam facilis et officia qui
 * - fugiat veniam minus
 * - et porro tempora
 * - laboriosam mollitia et enim quasi adipisci quia provident illum
 * - qui ullam ratione quibusdam voluptatem quia omnis
 * - illo expedita consequatur quia in
 * - quo adipisci enim quam ut ab
 * - molestiae perspiciatis ipsa
 * - id placeat tempore sunt eveniet pariatur velit
 * 
 * Cache hit - returning cached data
 * Total todos: 200
 * Completed todos: 90
 * Completed todos:
 * - delectus aut autem
 * - quis ut nam facilis et officia qui
 * - fugiat veniam minus
 * - et porro tempora
 * - laboriosam mollitia et enim quasi adipisci quia provident illum
 * - qui ullam ratione quibusdam voluptatem quia omnis
 * - illo expedita consequatur quia in
 * - quo adipisci enim quam ut ab
 * - molestiae perspiciatis ipsa
 * - id placeat tempore sunt eveniet pariatur velit
 */
async function bonusExercise() {
    // Your implementation here
}

// Helper function to run individual exercises
async function runExercise(exerciseNumber) {
    console.log(`\n=== Running Exercise ${exerciseNumber} ===`);
    try {
        switch(exerciseNumber) {
            case 1: await exercise1(); break;
            case 2: await exercise2(); break;
            case 3: await exercise3(); break;
            case 4: await exercise4(); break;
            case 5: await exercise5(); break;
            case 6: await exercise6(); break;
            case 7: await exercise7(); break;
            case 8: await exercise8(); break;
            case 9: await exercise9(); break;
            case 10: await exercise10(); break;
            case 'bonus': await bonusExercise(); break;
            default: console.log('Invalid exercise number');
        }
    } catch (error) {
        console.error(`Error in exercise ${exerciseNumber}:`, error.message);
    }
}

// Run all exercises
async function runAllExercises() {
    console.log('Starting Axios Exercises with JSONPlaceholder API\n');
    
    for (let i = 1; i <= 10; i++) {
        await runExercise(i);
    }
    
    await runExercise('bonus');
    
    console.log('\n=== All exercises completed! ===');
    
    // Close Redis connection
    await redisClient.quit();
}

// runExercise(1);        // Run exercise 1
// runExercise('bonus');  // Run bonus exercise
// runAllExercises();     // Run all exercises

module.exports = {
    exercise1,
    exercise2,
    exercise3,
    exercise4,
    exercise5,
    exercise6,
    exercise7,
    exercise8,
    exercise9,
    exercise10,
    bonusExercise,
    runExercise,
    runAllExercises
};

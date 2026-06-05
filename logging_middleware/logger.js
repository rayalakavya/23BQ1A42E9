const axios = require('axios');
const MY_ACCESS_TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyYXlhbGFrYXZ5YTIwMDRAZ21haWwuY29tIiwiZXhwIjoxNzgwNjM3NzI4LCJpYXQiOjE3ODA2MzY4MjgsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIxYjBhZDNmZi0xYmU2LTQ4NDktYTI5Ni0yMDQzYzgyNDFjNzYiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJyYXlhbGEga2F2eWEiLCJzdWIiOiJmYTc1YWViZi02M2FkLTRhNDYtYTEwOS0xNTczMDc2NzVkNzAifSwiZW1haWwiOiJyYXlhbGFrYXZ5YTIwMDRAZ21haWwuY29tIiwibmFtZSI6InJheWFsYSBrYXZ5YSIsInJvbGxObyI6IjIzYnExYTQyZTkiLCJhY2Nlc3NDb2RlIjoiUVFkRVl5IiwiY2xpZW50SUQiOiJmYTc1YWViZi02M2FkLTRhNDYtYTEwOS0xNTczMDc2NzVkNzAiLCJjbGllbnRTZWNyZXQiOiJId0F3WFJlWXFDVFJ6ZUtnIn0.W795DUXyaGr2sqlCjnGGZY6oGHbxtrzDmwj5Za2Yh70"
async function Log(stack, level, packageField,message){
    try{
        const response=await axios.post('http://4.224.186.213/evaluation-service/logs',{
          stack: stack.toLowerCase(),
          level: level.toLowerCase(),
          package: packageField.toLowerCase(),
          message: message
        }, {
            headers:{
                'Authorization': `Bearer ${MY_ACCESS_TOKEN}`,
                'Content-Type': 'application/json'
            }
        });
        console.log(`[Affordmed Server Synced] Log ID: ${response.data.logID}`);
    } catch(error){
        console.error("Failed sending log to test server:",error.response ? error.response.data : error.message);
    }
}
module.exports = { Log };
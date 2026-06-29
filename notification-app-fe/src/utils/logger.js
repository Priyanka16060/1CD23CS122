const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJwcml5YW5rYXYuMjNjc2VAY2FtYnJpZGdlLmVkdS5pbiIsImV4cCI6MTc4MjcxMzY3MywiaWF0IjoxNzgyNzEyNzczLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNjBhNTExNDgtMTcxZS00NGU0LTkyMTAtZjQ5YzhkODBhMWVmIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoicHJpeWFua2EgdiIsInN1YiI6IjZjMjhmMGZkLWUyZDEtNGE2OS1hZGY4LTdjM2VjZmUzNGJkNCJ9LCJlbWFpbCI6InByaXlhbmthdi4yM2NzZUBjYW1icmlkZ2UuZWR1LmluIiwibmFtZSI6InByaXlhbmthIHYiLCJyb2xsTm8iOiIxY2QyM2NzMTIyIiwiYWNjZXNzQ29kZSI6IkFwbnBUbSIsImNsaWVudElEIjoiNmMyOGYwZmQtZTJkMS00YTY5LWFkZjgtN2MzZWNmZTM0YmQ0IiwiY2xpZW50U2VjcmV0IjoiWndIek15andiVmNzQ0RBTSJ9.5R4L3BTwlYHG3MxfqkHiL4Pf6vv4shZA13PCgT6hMIk";

export async function Log(stack, level, packageName, message) {
  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`,
        },
        body: JSON.stringify({
          stack,
          level,
          package: packageName,
          message,
        }),
      }
    );

    const data = await response.json();
    console.log(data);
  } catch (err) {
    console.error(err);
  }
}
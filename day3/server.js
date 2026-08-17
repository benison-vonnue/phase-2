import http from "node:http";
const tasks = {
    payload: [],
    _id: 0,
};
export class HTTPError extends Error {
    statusCode;
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}
export function getTasks(id) {
    const task = tasks.payload.find((each) => each.id === id);
    if (!task) {
        throw new HTTPError("Invalid id", 400);
    }
    return task;
}
export function addTasks(body) {
    if (body === "") {
        throw new HTTPError("Invalid input", 400);
    }
    let requestBody;
    try {
        requestBody = JSON.parse(body);
    }
    catch (err) {
        throw new HTTPError("Invalid input", 400);
    }
    const content = requestBody.content ?? "";
    if (content === "") {
        throw new HTTPError("Invalid input", 400);
    }
    const id = ++tasks._id;
    const task = {
        id: id,
        content: content,
        progress: "To Do",
    };
    tasks.payload = [...tasks.payload, task];
    return { message: "Task Added" };
}
export function updateTask(body, id) {
    let data;
    try {
        data = JSON.parse(body);
    }
    catch (err) {
        throw new HTTPError("Invalid input", 400);
    }
    const { content, progress } = data;
    const task = tasks.payload.find((each) => each.id === id);
    if (!task) {
        throw new HTTPError("Invalid input, id not provided", 400);
    }
    task.content = content ?? task.content;
    task.progress = progress ?? task.progress;
    return { message: `Task of id: ${id} was updated` };
}
export function deleteTask(id) {
    tasks.payload = tasks.payload.filter((each) => each.id !== id);
    return { message: `Task of id: ${id} was deleted` };
}
export function handleRequest(method, url, body) {
    const regex = /^\/tasks\/(?<id>[0-9]+)\/?$/;
    if (url === "/tasks") {
        if (method === "POST") {
            return addTasks(body);
        }
        if (method === "GET") {
            return tasks;
        }
        throw new HTTPError("Method Not Allowed", 405);
    }
    if (regex.test(url)) {
        const id = regex.exec(url)?.[1];
        if (!id) {
            throw new HTTPError("Page not found", 404);
        }
        if (!parseInt(id)) {
            throw new HTTPError("Page not found", 404);
        }
        if (method === "GET") {
            return getTasks(parseInt(id));
        }
        if (method === "PATCH") {
            return updateTask(body, parseInt(id));
        }
        if (method === "DELETE") {
            return deleteTask(parseInt(id));
        }
        throw new HTTPError("Method Not Allowed", 405);
    }
    if (url === "/") {
        return { message: "Working" };
    }
    throw new HTTPError("Page not found", 404);
}
const server = http.createServer((request, response) => {
    const { headers, method = "GET", url = "/" } = request;
    let bodyArray = [];
    request
        .on("error", (err) => {
        console.error(err);
    })
        .on("data", (chunk) => {
        bodyArray.push(chunk);
    })
        .on("end", () => {
        const requestBody = Buffer.concat(bodyArray).toString();
        let body;
        let statusCode = 200;
        try {
            body = handleRequest(method, url, requestBody);
        }
        catch (err) {
            if (err instanceof HTTPError) {
                statusCode = err.statusCode;
            }
            body = { message: err.message };
        }
        response.on("error", (err) => {
            console.error(err);
        });
        response.writeHead(statusCode, { "Content-Type": "application/json" });
        const responseBody = { headers, method, url, body };
        response.end(JSON.stringify(responseBody));
    });
});
if (process.env.NODE_ENV !== "test") {
    server.listen(3000);
}

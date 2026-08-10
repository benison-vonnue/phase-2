# Project - Support Ticket API

## Endpoints

### Health Check

- **Method** : GET
- **Path** : /health
- **Description** : Checks health of server
- **Response Body**
```json
{
    "status": "up"
}
```

### Get all tickets

- **Method** : GET
- **Path** : /tickets
- **Description** : Get all tickets
- **Response Body**
```json
{
    "payload": [
        {
            "id": "9dfc44a7-ba97-4b31-a338-ba69146c41c6",
            "title": "some title",
            "description": "some description",
            "priority": "low",
            "status": "pending",
            "assignee": "benison"
        }
    ]
}
```

### Add ticket

- **Method** : POST
- **Path** : /tickets
- **Description** : Creates ticket
- **Request Body**
```json
{
    "title": "some title",
    "description": "some description",
    "priority": "low",
}
```
- **Response Body**
```json
{
    "message": "Ticket of id: 9dfc44a7-ba97-4b31-a338-ba69146c41c6 was added"
}
```

### Get ticket

- **Method** : GET
- **Path** : /tickets/:id
- **Description** : get ticket of id
- **Response Body**
```json
{
    "id": "9dfc44a7-ba97-4b31-a338-ba69146c41c6",
    "title": "some title",
    "description": "some description",
    "priority": "low",
    "status": "pending",
    "assignee": "benison"
}
```

### Update ticket status

- **Method** : PATCH
- **Path** : /tickets/:id/status
- **Description** : Update status of ticket of id
- **Request Body**
```json
{
    "status": "complete"
}
```
- **Response Body**
```json
{
    "message": "Ticket of id: 9dfc44a7-ba97-4b31-a338-ba69146c41c6 was updated"
}
```

### Update ticket assignee

- **Method** : PATCH
- **Path** : /tickets/:id/assignee
- **Description** : Update assignee of ticket of id
- **Request Body**
```json
{
    "assignee": "benison"
}
```
- **Response Body**
```json
{
    "message": "Ticket of id: 9dfc44a7-ba97-4b31-a338-ba69146c41c6 was updated"
}
```

### delete ticket

- **Method** : DELETE
- **Path** : /tickets/:id
- **Description** : delete ticket of id
- **Request Body**
- **Response Body**
```json
{
    "message": "Ticket of id: 9dfc44a7-ba97-4b31-a338-ba69146c41c6 was deleted"
}
```

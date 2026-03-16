class studentService {
    async getStudents() {
        let result = await fetch("http://localhost:3200/getStudents", {
            method: "GET",
            headers: {
                "Accept": "application/json",
                "Content-type": "application/json"
            },
        });
        result = await result.json();
        return result;
    }
    
    async postStudents(data) {
        let result = await fetch("http://localhost:3200/postStudents", {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-type": "application/json"
            },
            body: JSON.stringify(data),
        });
        result = await result.json();
        return result;
    }

    async deleteStudents(id) {
        let result = await fetch("http://localhost:3200/deleteStudents", {
            method: "DELETE",
            headers: {
                "Accept": "application/json",
                "Content-type": "application/json"
            },
            body: JSON.stringify({id}),
        });
        result = await result.json();
        return result;
    }

    async getOneStudent(id) {
        let result = await fetch(`http://localhost:3200/getStudent/${id}`, {
            method: "GET",
            headers: {
                "Accept": "application/json",
                "Content-type": "application/json"
            },
        });
        result = await result.json();
        return result;
    }
}

export default new studentService;
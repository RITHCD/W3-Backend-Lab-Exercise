// server.js
import express from 'express';
import courses from "./course.js";

const app = express();
const PORT = 3000;

// Route: GET /departments/:dept/courses
app.get('/departments/:dept/courses', (req, res) => {
    const { dept } = req.params;
    const { level, minCredits, maxCredits, semester, instructor } = req.query;

    
    if (minCredits !== undefined && maxCredits !== undefined) {
        if (parseInt(minCredits) > parseInt(maxCredits)) {
            return res.status(400).json({ error: 'minCredits cannot be greater than maxCredits' });
        }
    }

    const results = courses.filter((course) => {
        if (course.department.toLowerCase() !== dept.toLowerCase()) return false;
        if (level && course.level !== level) return false;
        if (minCredits !== undefined && course.credits < parseInt(minCredits)) return false;
        if (maxCredits !== undefined && course.credits > parseInt(maxCredits)) return false;
        if (semester && course.semester !== semester) return false;
        if (instructor && !course.instructor.toLowerCase().includes(instructor.toLowerCase())) return false;
        return true;
    });

    if (results.length === 0) {
        return res.status(404).json({ results: [], meta: { total: 0 }, message: 'No courses found.' });
    }
    res.json({ results, meta: { total: results.length } });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
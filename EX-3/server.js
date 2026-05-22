import express from 'express';
import courses from './course.js';
import logger from './logger.js';
import validateQuery from './validateQuery.js';
import auth from './auth.js';

const app = express();
const PORT = 3000;

// Global middleware - only once
app.use(logger);

// Route
app.get('/departments/:dept/courses', auth, validateQuery, (req, res) => {
    const { dept } = req.params;
    const { level, minCredits, maxCredits, semester, instructor } = req.query;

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
    console.log(`Server running on http://localhost:${PORT}`);
});
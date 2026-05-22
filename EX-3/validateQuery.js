function validateQuery(req, res, next) {
    const { minCredits, maxCredits } = req.query;

    // Check if minCredits is a valid integer
    if (minCredits !== undefined && isNaN(parseInt(minCredits))) {
        return res.status(400).json({
            error: "minCredits must be a valid integer"
        });
    }

    // Check if maxCredits is a valid integer
    if (maxCredits !== undefined && isNaN(parseInt(maxCredits))) {
        return res.status(400).json({
            error: "maxCredits must be a valid integer"
        });
    }

    // Check invalid range
    if (minCredits !== undefined && maxCredits !== undefined) {
        if (parseInt(minCredits) > parseInt(maxCredits)) {
            return res.status(400).json({
                error: "minCredits cannot be greater than maxCredits"
            });
        }
    }

    next();
}

export default validateQuery;
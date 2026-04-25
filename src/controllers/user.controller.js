exports.getAllUsers = (req, res) => {
    try {
        const users = [
            { id: 1, name: 'Shyma' },
            { id: 2, name: 'Ghanshyam' },
        ];
        return res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
};

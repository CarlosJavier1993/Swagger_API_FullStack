import jwt from 'jsonwebtoken';

const USER = {
    name: "admin",
    password: "123456"
};

export const login = (req, res) => {
    const { name, password } = req.body;

    if (name !== USER.name || password !== USER.password) {
        return res.status(401).json({ message: "Credenciales inválidas" });
    }

    const token = jwt.sign({ name }, "secretkey", { expiresIn: "1h" });

    res.json({
        name,
        token
    });
};
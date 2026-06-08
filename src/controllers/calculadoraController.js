const Calculation = require('../models/Calculation');

const toApiCalculation = (calculation) => {
    const payload = calculation.toJSON();

    return {
        id: payload.id,
        _id: payload.id,
        num1: payload.num1,
        num2: payload.num2,
        operation: payload.operation,
        result: payload.result,
        createdAt: payload.createdAt
    };
};

// Realiza o cálculo e salva no histórico
const calculate = async (req, res) => {
    try {
        const { num1, num2, operation } = req.body;

        if (num1 === undefined || num2 === undefined || !operation) {
            return res.status(400).json({ message: 'Dados incompletos para o cálculo.' });
        }

        let result = 0;
        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);

        switch (operation) {
            case '+': result = n1 + n2; break;
            case '-': result = n1 - n2; break;
            case '*': result = n1 * n2; break;
            case '/':
                if (n2 === 0) {
                    return res.status(400).json({ message: 'Divisão por zero não é permitida.' });
                }
                result = n1 / n2;
                break;
            default:
                return res.status(400).json({ message: 'Operação inválida.' });
        }

        const calculation = await Calculation.create({
            num1: n1,
            num2: n2,
            operation,
            result
        });

        res.status(201).json(toApiCalculation(calculation));
    } catch (error) {
        res.status(500).json({ message: 'Erro ao realizar cálculo.', error: error.message });
    }
};

// Busca o histórico de cálculos
const getHistory = async (req, res) => {
    try {
        const history = await Calculation.findAll({
            order: [['createdAt', 'DESC']],
            limit: 10
        });
        res.status(200).json(history.map(toApiCalculation));
    } catch (error) {
        res.status(500).json({ message: 'Erro ao buscar histórico.', error: error.message });
    }
};

// Limpa o histórico
const clearHistory = async (req, res) => {
    try {
        await Calculation.destroy({ where: {} });
        res.status(200).json({ message: 'Histórico limpo com sucesso.' });
    } catch (error) {
        res.status(500).json({ message: 'Erro ao limpar histórico.', error: error.message });
    }
};

module.exports = {
    calculate,
    getHistory,
    clearHistory
};
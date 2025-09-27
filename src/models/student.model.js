import { DataTypes } from 'sequelize'
import { sequelize } from './../core/db.js'

export const Student = sequelize.define("Student", {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { len: [2, 100] }
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { len: [2, 100] }
    },
    email: {
        type: DataTypes.STRING(150),
        allowNull: false,
        unique: true,
        validate: { isEmail: true }
    },
    birthdate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },
    status: {
        type: DataTypes.ENUM('Active', 'InActive'),
        allowNull: false,
        defaultValue: "Active"
    }

},
    {
        tableName: "students",
        timestamps: true,
        indexes: [
            { fields: ["email"], unique: true },
            { fields: ['lastName'] }
        ]
    })
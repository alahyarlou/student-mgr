import { DataTypes } from 'sequelize'
import { sequelize } from './../core/db.js'

export const Course = sequelize.define("course", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    code: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true,
        validate: {
            len: { args: [2, 20], msg: "Course code must be 2-20 chars" },
            is: { args: /^[A-Za-z0-9_-]+$/i, msg: "Only letters, numbers, - and _" }
        },
        comment: "e.g. CS101"
    },
    title: {
        type: DataTypes.STRING(200),
        allowNull: false,
        validate: { len: [2, 200] },
    },
    capacity: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 30,
        validate: { min: 1, max: 1000 },
    },
    units: {
        type: DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 3,
        validate: { min: 1, max: 5 },
    },
}, {
    tableName: "courses",
    timestamps: true,
    indexes: [
        { fields: ["code"], unique: true },
        { fields: ["title"] },
    ]
})
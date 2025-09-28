import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../config/sequelize";

export class Client extends Model {
  public id!: number;
  public nombre_completo!: string;
  public dpi!: string;
  public fecha_nacimiento!: Date;
  public sexo!: "M" | "F" | "Otro";
  public pais_nacimiento!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date | null;
}

Client.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre_completo: { type: DataTypes.STRING(100), allowNull: false },
    dpi: { type: DataTypes.STRING(13), unique: true, allowNull: false },
    fecha_nacimiento: { type: DataTypes.DATE, allowNull: false },
    sexo: { type: DataTypes.ENUM("M", "F", "Otro"), allowNull: false },
    pais_nacimiento: { type: DataTypes.STRING(100), allowNull: false },
  },
  {
    sequelize,
    tableName: "clientes",
    timestamps: true,
    paranoid: true,
  }
);

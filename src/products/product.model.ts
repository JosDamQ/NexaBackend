import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../config/sequelize";

export class Product extends Model {
  public id!: number;
  public nombre!: string;
  public tasa_interes!: number;
  public tipo!: "Ahorros" | "Monetaria";
  public calculo_interes!: "Diario" | "Mensual";

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date | null;
}

Product.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING(70), allowNull: false },
    tasa_interes: { type: DataTypes.DECIMAL(5, 2), allowNull: false },
    tipo: { type: DataTypes.ENUM("Ahorros", "Monetaria"), allowNull: false },
    calculo_interes: {
      type: DataTypes.ENUM("Diario", "Mensual"),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "productos",
    timestamps: true,
    paranoid: true,
  }
);

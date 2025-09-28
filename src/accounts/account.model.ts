import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../config/sequelize";
import { Client } from "../clients/client.model";
import { Product } from "../products/product.model";

export class Account extends Model {
  public id!: number;
  public numero_cuenta!: number;
  public estatus!: "Activa" | "Inactiva";
  public saldo!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date | null;

  // Relaciones tipadas correctamente
  public Client?: InstanceType<typeof Client>;
  public Product?: InstanceType<typeof Product>;
}

Account.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    numero_cuenta: { type: DataTypes.INTEGER, unique: true, allowNull: false },
    estatus: {
      type: DataTypes.ENUM("Activa", "Inactiva"),
      defaultValue: "Activa",
    },
    saldo: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0 },
  },
  {
    sequelize,
    tableName: "cuentas",
    timestamps: true,
    paranoid: true,
  }
);

Account.belongsTo(Product, { foreignKey: "producto_id" });
Account.belongsTo(Client, { foreignKey: "cliente_id" });

import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../config/sequelize";
import { Account } from "../accounts/account.model";
import { OperationCode } from "../operation-codes/operationCode.model";

export class Transaction extends Model {
  public id!: number;
  public monto!: number;
  public fecha_transaccion!: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date | null;

  public Account?: InstanceType<typeof Account>;
  public OperationCode?: InstanceType<typeof OperationCode>;
}

Transaction.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    monto: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    fecha_transaccion: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  },
  {
    sequelize,
    tableName: "transacciones",
    timestamps: false,
    paranoid: true,
  }
);

Transaction.belongsTo(Account, { foreignKey: "cuenta_id" });
Transaction.belongsTo(OperationCode, { foreignKey: "codigo_operacion_id" });

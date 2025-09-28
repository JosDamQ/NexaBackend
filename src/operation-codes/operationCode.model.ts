import { Model, DataTypes } from "sequelize";
import { sequelize } from "../../config/sequelize";

export class OperationCode extends Model {
  public codigo!: number;
  public descripcion!: string;
  public tipo!: "Credito" | "Debito";

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
  public readonly deletedAt!: Date | null;
}

OperationCode.init(
  {
    codigo: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    descripcion: { type: DataTypes.STRING(150), allowNull: false },
    tipo: { type: DataTypes.ENUM("Credito", "Debito"), allowNull: false },
  },
  {
    sequelize,
    tableName: "codigos_operacion",
    timestamps: true,
    paranoid: true,
  }
);

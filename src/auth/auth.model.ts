import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({ tableName: 'auth' })
export class Auth extends Model<Auth> {
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  username: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  password: string;
}

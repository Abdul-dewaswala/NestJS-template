import {
  Table,
  Column,
  Model,
  DataType,
  HasOne,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import { UserDetail } from './user-detail.model';

@Table({
  tableName: 'users',
  timestamps: true,
  underscored: true,
})
export class User extends Model {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING(100),
    allowNull: false,
    unique: true,
  })
  declare username: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
    unique: true,
  })
  declare email: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare password: string;

  @Column({
    type: DataType.STRING(100),
    allowNull: true,
  })
  declare firstname: string;

  @Column({
    type: DataType.STRING(100),
    allowNull: true,
  })
  declare lastname: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
    field: 'reset_token',
  })
  declare resetToken: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
    field: 'verify_token',
  })
  declare verifyToken: string;

  @Column({
    type: DataType.DATE,
    allowNull: true,
    field: 'verified_at',
  })
  declare verifiedAt: Date;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
    field: 'remember_token',
  })
  declare rememberToken: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  declare updatedAt: Date;

  @HasOne(() => UserDetail)
  declare userDetail: UserDetail;
}


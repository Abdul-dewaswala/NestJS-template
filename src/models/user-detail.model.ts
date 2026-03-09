import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';
import { User } from './user.model';

@Table({
  tableName: 'user_details',
  timestamps: true,
  underscored: true,
})
export class UserDetail extends Model {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    field: 'user_id',
  })
  declare userId: number;

  @Column({
    type: DataType.ENUM('male', 'female', 'other'),
    allowNull: true,
  })
  declare gender: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: true,
  })
  declare dob: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  declare phone: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare address: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
  })
  declare city: string;

  @Column({
    type: DataType.STRING(100),
    allowNull: true,
  })
  declare state: string;

  @Column({
    type: DataType.STRING(100),
    allowNull: true,
  })
  declare country: string;

  @Column({
    type: DataType.STRING(20),
    allowNull: true,
    field: 'zip_code',
  })
  declare zipCode: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: true,
    field: 'profile_picture',
  })
  declare profilePicture: string;

  @CreatedAt
  @Column({ field: 'created_at' })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  declare updatedAt: Date;

  @BelongsTo(() => User)
  declare user: User;
}


import { SequelizeModuleOptions } from '@nestjs/sequelize';
import { ConfigService } from '@nestjs/config';

const DEFAULT_PORTS: Record<string, number> = {
  mysql: 3306,
  postgres: 5432,
  mariadb: 3306,
  mssql: 1433,
  sqlite: 0,
};

export const getDatabaseConfig = (
  configService: ConfigService,
): SequelizeModuleOptions => {
  const dialect = configService.get<string>('DB_DIALECT', 'mysql');
  const defaultPort = DEFAULT_PORTS[dialect] ?? 3306;

  return {
    dialect: dialect as any,
    host: configService.get<string>('DB_HOST', 'localhost'),
    port: configService.get<number>('DB_PORT', defaultPort),
    username: configService.get<string>('DB_USERNAME', 'root'),
    password: configService.get<string>('DB_PASSWORD', ''),
    database: configService.get<string>('DB_NAME', 'nestjs_app'),
    autoLoadModels: true,
    synchronize: false,
    logging: false,
  };
};


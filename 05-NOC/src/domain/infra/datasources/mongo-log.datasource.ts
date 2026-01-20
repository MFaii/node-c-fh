import { LogModel } from "../../../data/mongo";
import { LogDatasource } from "../../datasources/log.datasource";
import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";

export class MongoLogDataSource implements LogDatasource {
  async saveLog(log: LogEntity): Promise<void> {
    const newLog = await LogModel.create(log);
    console.log("Mongo log create", newLog.id);
  }
  async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
    const logs = await LogModel.find({
      level: severityLevel,
    });
    return logs.map(LogEntity.fromObject);
  }
}

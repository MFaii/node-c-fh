import { envs } from "../config/plugins/envs.plugins";
import { LogSeverityLevel } from "../domain/entities/log.entity";
import { FileSystemDatasource } from "../domain/infra/datasources/file-system.datasource";
import { MongoLogDataSource } from "../domain/infra/datasources/mongo-log.datasource";
import { LogRepositoryImpl } from "../domain/infra/repositories/log.repository.impl";
import { CheckService } from "../domain/use-cases/checks/check-service";
import { SendEmailLogs } from "../domain/use-cases/email/send-email-logs";
import { CronService } from "./cron/cron-service";
import { EmailService } from "./email/email.service";

const logRepository = new LogRepositoryImpl(
  // new FileSystemDatasource()
  new MongoLogDataSource()
);

export class Server {
  public static async start() {
    console.log("Server started...");

    /* Mandar email */
    /* const emailService = new EmailService();
    new SendEmailLogs(emailService, fileSystemLogRepository).execute([
      "mrkpo205yt@gmail.com",
    ]); */

    /* await emailService.sendEmailWithFileSystemLogs(["mrkpo205yt@gmail.com"]); */

    /* const logs = await logRepository.getLogs(LogSeverityLevel.low);
    console.log(logs); */

    // CronService.createJob("*/5 * * * * *", () => {
    //   const url = "http://google.com";
    //    new CheckService(
    //     logRepository,
    //     () => console.log(`${url} is ok`),
    //     (error) => console.log(error)
    //   ).execute(url);
    // });
  }
}

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { CommentsModule } from './comments/comments.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    UsersModule,
    CommentsModule,
    MongooseModule.forRoot(
      'mongodb://threads-user:ThreadsDev2026@ac-a3unuxy-shard-00-00.xvtsqyz.mongodb.net:27017,ac-a3unuxy-shard-00-01.xvtsqyz.mongodb.net:27017,ac-a3unuxy-shard-00-02.xvtsqyz.mongodb.net:27017/threads?ssl=true&replicaSet=atlas-uh34gs-shard-0&authSource=admin&appName=Cluster0',
    ),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // Required for *ngFor
import { CommentService } from '../services/comment.service';
import { Comment } from '../interfaces/comment.interface';
import { CommentComponent } from '../components/comment/comment.component';
import { CommentFormComponent } from '../components/comment-form/comment-form.component';

@Component({
  selector: 'app-home',
  standalone: true, // Assuming standalone based on the error messages
  imports: [CommonModule, CommentComponent, CommentFormComponent], 
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  commentService = inject(CommentService);
  comments = signal<Comment[]>([]);

  ngOnInit() {
    this.getComments();
  }

  getComments() {
    this.commentService.getComments().subscribe((comments: Comment[]) => {
      this.comments.set(comments);
    });
  }

  // This method was missing in your error log
  createComment(formValues: { text: string }) {
    this.commentService
      .createComment({
        text: formValues.text,
        // Ensure you have logic to get the real user ID here
        userId: 'some-user-id', 
      })
      .subscribe((newComment: Comment) => {
        this.comments.set([newComment, ...this.comments()]);
      });
  }
}
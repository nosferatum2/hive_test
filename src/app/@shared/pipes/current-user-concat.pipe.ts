import { Pipe, PipeTransform } from '@angular/core';
import { CredentialsService } from '@app/auth';

// pure by default
@Pipe({
  name: 'currentUserConcat'
})
export class CurrentUserConcatPipe implements PipeTransform {
  constructor(private credentialsService: CredentialsService) {
  }

  transform(value: string): string {
    const username: string | undefined = this.credentialsService.credentials?.username
    return username ? `${value}, ${username}` : value;
  }
}

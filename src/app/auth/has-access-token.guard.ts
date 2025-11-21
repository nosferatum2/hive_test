import { Injectable } from '@angular/core';
import { CanLoad, Route, Router, UrlSegment, UrlTree } from '@angular/router';
import { CredentialsService } from '@app/auth/credentials.service';

@Injectable({
  providedIn: 'root',
})
export class HasAccessTokenGuard implements CanLoad {
  constructor(private router: Router, private credentialsService: CredentialsService) {}

  canLoad(route: Route, _segments: UrlSegment[]): boolean | UrlTree {
    const url = '/' + (route.path ?? '');
    return this.checkAuth(url);
  }

  private checkAuth(redirectUrl: string): boolean | UrlTree {
    const token = this.credentialsService.credentials?.token;

    if (token) {
      return true;
    }

    return this.router.createUrlTree(['/login'], {
      queryParams: { redirect: redirectUrl },
    });
  }
}

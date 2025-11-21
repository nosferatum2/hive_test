import { CurrentUserConcatPipe } from './current-user-concat.pipe';
import { CredentialsService } from '@app/auth';

describe('CurrentUserConcatPipe', () => {
  let pipe: CurrentUserConcatPipe;
  let mockCredentialsService: jasmine.SpyObj<CredentialsService>;

  beforeEach(() => {
    mockCredentialsService = jasmine.createSpyObj('CredentialsService', [], {
      credentials: { username: 'testuser' }
    });
    pipe = new CurrentUserConcatPipe(mockCredentialsService as any);
  });

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should concatenate username when credentials exist', () => {
    const result = pipe.transform('Hello');
    expect(result).toBe('Hello, testuser');
  });

  it('should return original value when no username', () => {
    Object.defineProperty(mockCredentialsService, 'credentials', { value: null });
    const result = pipe.transform('Hello');
    expect(result).toBe('Hello');
  });
});

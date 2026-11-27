import * as keychain from 'react-native-keychain';
import { v4 as uuidv4 } from 'uuid';

const TOKEN_SERVICE = 'com.privateStoage.auth';

export const generateToken = (): string => {
  return uuidv4();
};

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const SecureStore = {
  async CheckBiometrics() {
    const biometricType = await keychain.getSupportedBiometryType();
    return biometricType;
  },

  async saveTokens(tokens: AuthTokens): Promise<void> {
    await keychain.setGenericPassword('authTokens', JSON.stringify(tokens), {
      service: TOKEN_SERVICE,
      accessible: keychain.ACCESSIBLE.WHEN_UNLOCKED,
      accessControl: keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
    });
  },

  async getTokens(): Promise<AuthTokens | null> {
    const result = await keychain.getGenericPassword({
      service: TOKEN_SERVICE,
      authenticationPrompt: {
        title: 'Authenticate to access your tokens',
        subtitle: 'Verify your identity',
        cancel: 'Cancel',
      },
    });

    if (result) {
      return JSON.parse(result.password) as AuthTokens;
    }

    return null;
  },

  async getAcessToken(): Promise<string | null> {
    const tokens = await this.getTokens();
    return tokens?.accessToken ?? null;
  },

  async clearTokens(): Promise<void> {
    await keychain.resetGenericPassword({
      service: TOKEN_SERVICE,
    });
  },
};

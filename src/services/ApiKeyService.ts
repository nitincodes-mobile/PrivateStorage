import NativeApiKey from '../specs/NativeApiKey';

class ApiKeyService {
  static getApiKey(): string {
    return NativeApiKey.getApiKey();
  }
}

export default ApiKeyService;

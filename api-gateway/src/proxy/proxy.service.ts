import { type AxiosInstance, type Method } from "axios";
import { serviceConfig } from "../configs/service.config";

interface UserInfo {
  userId: string;
  email: string;
  role: string;
}

export class ProxyService {
  constructor(private readonly httpService: AxiosInstance) {}

  async proxyRequest(
    serviceName: keyof typeof serviceConfig,
    method: string,
    path: string,
    data?: unknown,
    headers?: Record<string, string>,
    userInfo?: UserInfo,
  ) {
    const service = serviceConfig[serviceName];
    const url = `${service.url}${path}`;

    console.log(`Proxying ${method} request to ${serviceName}: ${url}`);

    return this.httpService.request({
      method: method as Method,
      url,
      data,
      headers,
      timeout: service.timeout,
      validateStatus: () => true,
    });
  }
}

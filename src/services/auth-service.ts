/* eslint-disable import/no-anonymous-default-export */
import type { AxiosResponse } from "axios";
import type {
    IForgotPasswordEmailModel,
    IForgotPasswordOTPModel,
    IForgotPasswordPasswordModel,
    ILoginRequestModel,
    ILoginResponseModel,
    IRefreshTokenResponseModel,
} from "../models/account";
import type { ApiResponseModel } from "./api";
import httpService from "./http-service";

const endPointBaseURL = `admin`;

const getHeartbeatCheck = async (): Promise<AxiosResponse<ApiResponseModel<boolean>>> =>
    httpService.get<ApiResponseModel<boolean>>(`home/heartbeat`);

const login = async (requestBody: ILoginRequestModel): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.post<ApiResponseModel<ILoginResponseModel>>(`${endPointBaseURL}/login`, requestBody);

const refreshToken = async (): Promise<AxiosResponse<ApiResponseModel<IRefreshTokenResponseModel>>> =>
    httpService.post<ApiResponseModel<IRefreshTokenResponseModel>>(`${endPointBaseURL}/refresh-token`, {});

const logout = async (): Promise<AxiosResponse<ApiResponseModel<boolean>>> => httpService.post<ApiResponseModel<boolean>>(`${endPointBaseURL}/logout`, {});

const forgotPassword = async (requestBody: IForgotPasswordEmailModel): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.post<ApiResponseModel<ILoginResponseModel>>(`forgot_password/`, requestBody);

const varifyOTP = async (requestBody: IForgotPasswordOTPModel): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.post<ApiResponseModel<ILoginResponseModel>>(`verify_otp/`, requestBody);

const resendOTP = async (): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.get<ApiResponseModel<ILoginResponseModel>>(`resend_otp/`);

const resetPassword = async (requestBody: IForgotPasswordPasswordModel): Promise<AxiosResponse<ApiResponseModel<ILoginResponseModel>>> =>
    httpService.post<ApiResponseModel<ILoginResponseModel>>(`${endPointBaseURL}/resetPassword`, requestBody);


export default {
    getHeartbeatCheck,
    login,
    refreshToken,
    logout,
    forgotPassword,
    varifyOTP,
    resendOTP,
    resetPassword
};

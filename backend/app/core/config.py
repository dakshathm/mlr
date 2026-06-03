from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

    DATABASE_URL: str
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    ADMIN_EMAIL: str = "admin@gmail.com"
    ADMIN_PASSWORD: str = "admin@2026"
    CORS_ORIGINS: list[str] = ["http://localhost:3000", "http://localhost:3005"]

    CLOUDFLARE_ACCOUNT_ID: str = ""
    R2_ACCESS_KEY_ID: str = ""
    R2_SECRET_ACCESS_KEY: str = ""
    R2_BUCKET_NAME: str = "mtc-assets"
    R2_PUBLIC_URL: str = ""
    R2_ENDPOINT_URL: str = ""

    GOOGLE_PLACES_API_KEY: str = ""
    GOOGLE_PLACE_ID: str = ""


settings = Settings()

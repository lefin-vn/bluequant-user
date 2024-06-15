# The client side for BlueQuant

This is the codebase for the client side in BlueQuant.

## Getting Started

- Prerequisite

  > NodeJS 20+ (20.11.1)
  >
- Step 1: Install the node modules

  > `npm install`
  >
- Step 2: Copy the env file

  > `cp .env.example  .env`
  >
- Step 3: Run the development server:

  ```bash
  npm run dev
  # or
  yarn dev
  ```

## Generate messages i18n tool

- Step 1: Copy the env file & edit variable

  ```bash
  cp .env.tool.example  .env
  ```
- Step 2: Run main script this tool

  ```bash
  npm run ts tools/generate-messages.ts
  ```

## Deployment

```bash
# build image
sudo docker-compose up --build -d
```

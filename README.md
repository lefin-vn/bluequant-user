# User website for BlueQuant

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

- Step 1: Access tools folder
  ```bash
  cd tools
  ```

- Step 2: Copy the env file & edit variable

  ```bash
  cp .env.tool.example  .env
  ```
- Step 3: Run main script this tool

  ```bash
  node generate-message
  ```

## Deployment

```bash
# build image
sudo docker-compose up --build -d
```

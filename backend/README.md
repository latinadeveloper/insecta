<p align="center">
  <a href="" target="blank"><img src="images/bugswiri.png" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">App to collect data about the bugs we find. </p>

## Description
A way to keep track of the bugs/insects we find.
This app manages an insect collection by allowing users to add, edit, and view detailed records of insects, 
including information on species, location, collection event, and physical descriptions. 
It uses a NestJS and Prisma backend with a GraphQL API, and a React frontend with Apollo Client for seamless data interactions.


## Project Structure 
```
insecta-app/
├── backend/                             # Backend application
│   ├── prisma/                          # Prisma configuration and migrations
│   │   ├── schema.prisma                # Prisma schema with models (Family, Insect, etc.)
│   │   ├── .env                         # Environment variables (database URL)
│   │   ├── migrations/                  # Prisma migration files
│   ├── src/
│   │   ├── app.module.ts                # Main NestJS module
│   │   ├── prisma/                      # Prisma service for database interaction
│   │   │   ├── prisma.module.ts
│   │   │   └── prisma.service.ts
│   │   ├── modules/
│   │   │   ├── insect/                  # Core Insect module
│   │   │   │   ├── insect.model.ts      # Insect GraphQL model with nickname and description
│   │   │   │   ├── insectDescription.model.ts # Insect description (color, texture, smell)
│   │   │   │   ├── insect.module.ts     # Insect NestJS module definition
│   │   │   │   └── insect.resolver.ts   # Insect resolver for GraphQL CRUD operations
│   │   │   ├── family/                  # Supporting Family module
│   │   │   │   └── family.model.ts      # Family GraphQL model
│   │   │   ├── species/                 # Supporting Species module
│   │   │   │   └── species.model.ts     # Species GraphQL model
│   │   │   └── location/                # Supporting Location module
│   │   │       └── location.model.ts    # Location GraphQL model for coordinates
│   ├── package.json                     # Backend dependencies
│   └── tsconfig.json                    # TypeScript configuration

├── frontend/                            # Frontend application
│   ├── public/                          # Static assets
│   │   └── index.html                   # Main HTML file for the frontend
│   ├── src/
│   │   ├── App.tsx                      # Main React component with Apollo setup
│   │   ├── index.tsx                    # Entry point for React
│   │   ├── components/                  # React components for CRUD operations
│   │   │   ├── MainPage.tsx             # Main component for managing insects
│   │   │   ├── InsectList.tsx           # Component for displaying the insect list
│   │   │   └── InsectForm.tsx           # Form component for adding/editing insects
│   │   ├── graphql/                     # GraphQL queries and mutations
│   │   │   └── insectQueries.ts         # Queries and mutations for Insect CRUD
│   ├── package.json                     # Frontend dependencies
│   ├── tsconfig.json                    # TypeScript configuration
│   └── esbuild.config.js                # Build configuration for esbuild

└── README.md                            # Project documentation

```

## Stay in touch





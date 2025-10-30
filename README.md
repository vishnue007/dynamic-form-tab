
# dynamic-form-tab
# Dynamic Forms with Multi-tab State Management

A clean, simplified Angular application that demonstrates dynamic form generation with multi-tab state management using Angular reactive forms, signal-based architecture, and OnPush change detection.

## Features

✅ **Dynamic Form Generator** - Renders forms from JSON schemas  
✅ **Multi-tab Interface** - Two independent forms (Form A & Form B)  
✅ **State Management** - Persists form state per tab using localStorage  
✅ **OnPush Change Detection** - Optimized performance with OnPush strategy  
✅ **Signal-based Architecture** - Modern Angular signals for reactivity  
✅ **Form Validation** - Built-in required and email validators  

## Architecture

### Components

- **App Component** - Main container with tab navigation and schema definitions
- **DynamicFormComponent** - Reusable form generator that accepts JSON schema

### Services

- **FormStateService** - Manages form state persistence across tabs using localStorage

### Key Features

1. **Dynamic Form Generation**: Forms are generated based on JSON schema configuration
2. **State Persistence**: Each tab maintains its own form state independently
3. **Change Detection Optimization**: Uses OnPush strategy for better performance
4. **Signal-based**: Leverages Angular signals for reactive updates
5. **Clean Code**: Simplified, maintainable codebase without unnecessary complexity

## Form Schemas

### Form A
```json
[
  { "type": "text", "label": "Full Name", "name": "fullName", "required": true },
  { "type": "email", "label": "Email", "name": "email" },
  { "type": "checkbox", "label": "Subscribe", "name": "subscribe" }
]
```

### Form B
```json
[
  { "type": "text", "label": "Username", "name": "username", "required": true },
  { "type": "password", "label": "Password", "name": "password", "required": true },
  { "type": "checkbox", "label": "Remember Me", "name": "remember" }
]
```

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.7.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


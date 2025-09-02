

# App Calculator


A demo project in Angular 20 implementing a calculator. It demonstrates how to program an application with no prior Angular and Typescript knowledge with

- Routing

- Calling external web service

- Error handling

- Typesetting and layout

- Typescripting

- Composing more components on a page

- Etc.

My experience is that Angular is kind of messy: A lot of tiny files that are dependent on each other, documentation that is either misleading on angular.dev, deprecated or easy to misunderstand plus some magic and abstractions. That said there are most of the time productive error and warning messages and the auto reload function is generally good but sometimes a ^C is neccessary.


## Calculation local or by server

The app contains two services that do calculations: `CalculationService` that do local calculations and `CalcRemoteService` that calls a remote service to do the calculation. In this case a Python script (but could be whatever):

```Python
import uvicorn
import json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def calc_simple(left_par: str, right_par: str, operation: str) -> (float, bool, str):
    try:
        a: float = float(left_par)
        b: float = float(right_par)
    except ValueError as e:
        return 0, False, f"Could not parse: {e}"

    if operation == "+":
        return (a + b), True, ""
    elif operation == "-":
        return (a - b), True, ""
    elif operation == "*":
        return (a * b), True, ""
    elif operation == "/":
        return (a / b), True, ""
    else:
        return 0, False, f"Unknow operation: {operation}"

@app.get("/")
def info():
    return "Hello from calc-server"

@app.get("/calc")
def calc_endpoint(left: str, right: str, operation: str):
    result, valid, err_msg = calc_simple(left, right, operation)
    return {
        "left": left,
        "right": right,
        "operation": operation,
        "result": result,
        "valid": valid,
        "err_msg": err_msg
    }


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=3000)
```  

To choose each change constructor in `class Numpad` and `class CalcDisp`. Example:

```Typescript
constructor(private calculationService: CalculationService) { } // <-- Local calc
constructor(private calculationService: CalcRemoteService) { } // <-- Server calc
```


## Development

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.6.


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

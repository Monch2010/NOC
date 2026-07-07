import { LogEntity } from "../../entities/log.entity";
import { CheckService } from "./check-service"
import { CheckServiceMultiple } from "./check-service-multiple";

describe('CheckServiceMultiple use case', () => {

    const mockRepository1 = {
        saveLog: jest.fn(),
        getLogs: jest.fn()
    }
    const mockRepository2 = {
        saveLog: jest.fn(),
        getLogs: jest.fn()
    }
    const mockRepository3 = {
        saveLog: jest.fn(),
        getLogs: jest.fn()
    }

    const mockRepositories = [mockRepository1, mockRepository2, mockRepository3];
    const successCallback = jest.fn();
    const errorCallback = jest.fn();

    const checkServiceMultiple = new CheckServiceMultiple( 
        mockRepositories,
        successCallback,
        errorCallback
    
    );

    beforeEach( () =>{
        jest.clearAllMocks();
    })

    test('should call successCallback when fetch returns true', async() => {

        const wasOk = await checkServiceMultiple.execute('https://google.com');
        expect( wasOk ).toBe(true);
        expect( successCallback ).toHaveBeenCalled();
        expect( errorCallback ).not.toHaveBeenCalled();

        expect( mockRepository1.saveLog).toHaveBeenCalledWith( expect.any( LogEntity ));
        expect( mockRepository2.saveLog).toHaveBeenCalledWith( expect.any( LogEntity ));
        expect( mockRepository3.saveLog).toHaveBeenCalledWith( expect.any( LogEntity ));
        
    })

    test('should call errorCallback when fetch returns false', async() => {

        const wasOk = await checkServiceMultiple.execute('https://gsasdfoogle.com');
        expect( wasOk ).toBe(false);
       
        expect( successCallback ).not.toHaveBeenCalled();
        expect( errorCallback ).toHaveBeenCalled();

        expect( mockRepository1.saveLog).toHaveBeenCalledWith( expect.any( LogEntity ));
        expect( mockRepository2.saveLog).toHaveBeenCalledWith( expect.any( LogEntity ));
        expect( mockRepository3.saveLog).toHaveBeenCalledWith( expect.any( LogEntity ));
        

    }, 20000)

})
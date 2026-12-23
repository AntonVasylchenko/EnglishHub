use std::error::Error;
use web_sys::console;

pub fn get_result<T, U: Error>(input: Result<T, U>) -> Result<T, String> {
    match input {
        Result::Ok(value) => Result::Ok(value),
        Result::Err(error) => {
            let error_result = format!("{error:?}");
            console::error_1(&format!("{error_result}").into());
            Result::Err(error_result)
        }
    }
}

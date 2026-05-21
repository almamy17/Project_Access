import React, { useEffect, useState } from 'react';
import { matcher_file } from '../redux/actions/matcher.action';
import { useDispatch } from 'react-redux';

const TableComponent = ({ correspondence,data, colonnes, taFinal }) => {
  const [selectedValues, setSelectedValues] = useState(data)
  const dispatch = useDispatch()
  const handleSubmit2 = (event) => {
    event.preventDefault();
    const data_file2 = {
      corresFeuilles: correspondence,
      corresColonnes: selectedValues
    }
    dispatch(matcher_file(data_file2))
    taFinal(selectedValues)
    console.log(selectedValues)
  };
  // const initializeSelectedValues = (data) => {
  //       const initialSelectedValuesTa = {};
  //       Object.keys(data).forEach(column => {
  //         initialSelectedValuesTa[column] = {};
  //         Object.keys(data[column]).forEach(key => {
  //           initialSelectedValuesTa[column][key] = '';
  //         });
  //       })
  //       setSelectedValues(initialSelectedValuesTa);
  //   };
  const handleSelectChange = (column, key, value) => {
    setSelectedValues(prevSelectedValues => ({
      ...prevSelectedValues,
      [column]: {
        ...prevSelectedValues[column],
        [key]: value
      }
    }));
    

  };
  const getColumnData = (column) => {
    const columnData = [];
    Object.keys(data[column]).forEach(key => {
      const value = data[column][key];

      if (value !== undefined && value !== null) {
        const rowData = {
          key: key,
          value: value
        };

        columnData.push(rowData);
      }
    });

    return columnData;
  };
  let innerKeys = [];
  if (Object.keys(data).length > 0) {
    innerKeys = Object.keys(data[Object.keys(data)[0]]);
  }
  return (
    <form onSubmit={handleSubmit2}>
      {data && correspondence && colonnes && <><h2 className='flex items-center justify-center font-bold text-xl text-orange-500 mt-5'>Colonnes</h2>
      <table className="max-w-full">
        <thead>
          <tr>
            {Object.keys(data).map(column => (
              <th key={column} className="px-4 py-2  text-sm text-left">
                <div style={{ textAlign: 'left' }}>{column}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data && correspondence && colonnes  && (
            <tr key={Date.now()} className='text-sm'>
              {Object.keys(data).map(column => (
                <td key={`${column}-${Date.now()}`} className="px-2 py-2  text-sm border">
                  {/* {getColumnData(column).map(rowData => (
                    <div key={`${column}-${rowData.key}`}>
                      <strong>{rowData.key}:</strong> {rowData.value}
                    </div>
                  ))} */}
                  {getColumnData(column).map(rowData => (
                    <div key={`${column}-${rowData.key}`}>
                      <strong>{rowData.key}:</strong>
                      {/* <select value={selectedValues[column][rowData.key]} onChange={e => handleSelectChange(column, rowData.key, e.target.value)}> */}
                      <select value={selectedValues[column][rowData.key] ? selectedValues[column][rowData.key] : '-'} onChange={e => handleSelectChange(column, rowData.key, e.target.value)}>
                        {/* <option disabled selected>
                      Select an option
                    </option> */}
                        {Object.entries(colonnes[column]).map(
                          ([optionKey, optionValue]) => (
                            <option key={optionKey} selected={rowData.value === optionValue} value={optionValue}>
                              {optionValue}
                            </option>
                          )
                        )}
                      </select>

                    </div>
                  ))}

                </td>
              ))}
            </tr>

          )}
        </tbody>
      </table>
      </>}
      <div className='flex  items-center justify-center'>
        {Object.entries(data).length > 0 && <button type='submit' className=" flex items-center justify-center bg-orange-500 h-10 w-30 text-2xl font-semibold mt-5 text-white py-2 px-4 rounded-md">
          Valider Colonnes
        </button>}
      </div>
    </form>
  );
};

export default TableComponent;

import type { Leave } from "../../../types";
import classNames from "../../../utils/classNames";
import { getDate, getTotalDays } from "../../../utils/dates";
import ActionSpan from "../../ui/ActionSpan";
import StatusSpan from "../../ui/StatusSpan";
import TypeSpan from "../../ui/TypeSpan";
import styles from "./TableCard.module.css";

interface Props {
  data: Leave;
}

const TableCard = ({ data }: Props) => {
  return (
    <tr className={styles.tableRow}>
      <td className={styles.tableData}>
        <TypeSpan type={data.type} />
      </td>
      <td className={styles.tableData}>{getDate(data.startDate)}</td>
      <td className={styles.tableData}>{getDate(data.endDate)}</td>
      <td className={classNames(styles.tableData, styles.tableDataDay)}>
        {`${getTotalDays(data.startDate, data.endDate)}d`}
      </td>
      <td className={styles.tableData}>{data.reason}</td>
      <td className={styles.tableData}>
        <StatusSpan status={data.status} />
      </td>
      <td className={styles.tableData}>
        <ActionSpan status={data.status} id={data.id} />
      </td>
    </tr>
  );
};

export default TableCard;
